'use client';

import { Check, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const packages = [
    {
      name: 'Prototype Package',
      price: '$499',
      description: 'Perfect for validating your idea',
      features: [
        'One AI-powered MVP (no revisions)',
        'Alchemist\'s Playbook & documentation',
        'Tool & service recommendations',
        'Clear roadmap with next steps',
        'Source code ownership',
        '7-day delivery guarantee'
      ],
      cta: 'Start Your Prototype',
      popular: false,
      analytics: 'pricing-prototype-package'
    },
    {
      name: 'Pro Package',
      price: '$899',
      description: 'For serious founders who want more',
      features: [
        'Everything in Prototype Package',
        'One revision included',
        '30-minute walkthrough call',
        'Priority delivery (5 days)',
        'Extended documentation',
        'Architecture consultation',
        '30 days of email support'
      ],
      cta: 'Start Your Prototype',
      popular: true,
      analytics: 'pricing-pro-package'
    }
  ];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-gray-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6 text-[#F5F5F7]">
            Simple, <span className="text-[#FED66D]">Transparent</span> Pricing
          </h2>
          <p className="text-xl text-[#F5F5F7]/80 max-w-3xl mx-auto">
            No hidden fees, no hourly rates, no scope creep. Just fixed pricing for predictable results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`relative bg-gradient-to-b from-gray-800/40 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 hover:shadow-2xl alchemy-glow h-full min-h-[600px] flex flex-col ${
                pkg.popular 
                  ? 'border-[#FED66D]/50 hover:border-[#FED66D] hover:shadow-[#FED66D]/20 scale-105' 
                  : 'border-gray-700/30 hover:border-[#FED66D]/30 hover:shadow-[#FED66D]/10'
              }`}
              style={{ marginTop: pkg.popular ? '1rem' : '1rem' }}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-[#FED66D] to-[#F59E0B] text-[#0B0B12] px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8 mt-4">
                <h3 className="font-serif text-2xl font-bold mb-2 text-[#F5F5F7]">
                  {pkg.name}
                </h3>
                <p className="text-[#F5F5F7]/60 mb-4">
                  {pkg.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-serif text-4xl font-bold text-[#FED66D]">
                    {pkg.price}
                  </span>
                  <span className="text-[#F5F5F7]/60">one-time</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-[#5CFBF7]/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-[#5CFBF7]" />
                    </div>
                    <span className="text-[#F5F5F7]/80 text-sm leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <a
                  href="#start-prototype"
                  className={`block w-full text-center py-4 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    pkg.popular 
                      ? 'bg-gradient-to-r from-[#FED66D] to-[#F59E0B] text-[#0B0B12] hover:shadow-lg hover:shadow-[#FED66D]/25 hover:scale-105' 
                      : 'border-2 border-[#5CFBF7] text-[#5CFBF7] hover:bg-[#5CFBF7] hover:text-[#0B0B12] hover:shadow-lg hover:shadow-[#5CFBF7]/25'
                  }`}
                  data-analytics={pkg.analytics}
                >
                  <span className="flex items-center justify-center gap-2">
                    {pkg.cta}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-[#F5F5F7]/60 text-sm">
            Not sure which package is right for you? 
            <a href="#contact" className="text-[#5CFBF7] hover:text-[#5CFBF7]/80 transition-colors duration-300 ml-1">
              Let's talk
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;