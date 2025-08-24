'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What counts as an MVP?',
      answer: 'An MVP (Minimum Viable Product) is a working prototype with core features that demonstrates your idea\'s value proposition. It includes user interfaces, basic functionality, AI integration where applicable, and enough polish to show to potential users or investors. It\'s not a full product, but a solid foundation you can build upon.'
    },
    {
      question: 'Do I own the code?',
      answer: 'Absolutely! You receive full ownership of all source code, documentation, and deliverables. There are no licensing restrictions, ongoing fees, or dependencies that tie you to us. You can modify, distribute, or commercialize the code as you see fit. We believe in complete transparency and ownership.'
    },
    {
      question: 'Why no revisions in the base plan?',
      answer: 'Our base package focuses on speed and affordability. We invest significant time upfront in understanding your requirements through our detailed intake process. This approach keeps costs down while ensuring we build what you need. For projects requiring iterations, our Pro package includes one revision and ongoing consultation.'
    },
    {
      question: 'Can you help finish the full product?',
      answer: 'While our core service is rapid prototyping, we can recommend trusted development partners from our network. The Alchemist\'s Playbook includes detailed guidance on hiring developers, choosing tools, and managing the development process. We occasionally take on full development projects for the right fit—reach out to discuss.'
    },
    {
      question: 'What if I\'m not satisfied? Do you offer refunds?',
      answer: 'We stand behind our work. If we don\'t deliver a working prototype that meets the agreed specifications within 7 days, you get a full refund. However, we work closely with you during intake to ensure clear expectations and have a 100% delivery rate. Satisfaction is our priority.'
    },
    {
      question: 'What technologies do you use?',
      answer: 'We primarily use modern web technologies like React, Next.js, Node.js, and various AI APIs (OpenAI, Anthropic, etc.). Technology choices depend on your specific needs, but we focus on mainstream, well-supported tools that are easy to hire for and extend. The Playbook includes our reasoning for each choice.'
    }
  ];

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6 text-[#F5F5F7]">
            Frequently Asked <span className="text-[#FED66D]">Questions</span>
          </h2>
          <p className="text-xl text-[#F5F5F7]/80">
            Everything you need to know about our process
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-sm rounded-xl border border-gray-700/30 overflow-hidden transition-all duration-300 hover:border-[#FED66D]/30"
            >
              <button
                className="w-full px-6 py-6 text-left flex items-center justify-between gap-4 hover:bg-gray-800/20 transition-colors duration-300"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <h3 className="font-serif text-lg font-semibold text-[#F5F5F7] pr-4">
                  {faq.question}
                </h3>
                <ChevronDown 
                  className={`w-5 h-5 text-[#FED66D] transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-[#F5F5F7]/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;