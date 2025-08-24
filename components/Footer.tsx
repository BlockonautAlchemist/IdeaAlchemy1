'use client';

import { Mail, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-t from-black/20 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-[#FED66D] to-[#F59E0B] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0B0B12]" fill="currentColor">
                  <circle cx="12" cy="8" r="3"/>
                  <circle cx="8" cy="16" r="2"/>
                  <circle cx="16" cy="16" r="2"/>
                  <path d="M12 11v5m-4-1l4-4m0 0l4 4"/>
                </svg>
              </div>
              <span className="font-serif text-xl font-bold bg-gradient-to-r from-[#FED66D] to-[#F59E0B] bg-clip-text text-transparent">
                IdeaAlchemy
              </span>
            </div>
            <p className="text-[#F5F5F7]/60 mb-6 max-w-md">
              Where ideas are transmuted into reality. We help founders transform visions into working AI-powered prototypes.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://twitter.com/ideaalchemy"
                className="w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center text-[#F5F5F7]/60 hover:text-[#5CFBF7] hover:bg-[#5CFBF7]/10 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/company/ideaalchemy"
                className="w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center text-[#F5F5F7]/60 hover:text-[#5CFBF7] hover:bg-[#5CFBF7]/10 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-lg font-semibold text-[#F5F5F7] mb-4">
              Get In Touch
            </h3>
            <div className="space-y-3">
              <a
                href="mailto:contact@ideaalchemy.com"
                className="flex items-center gap-3 text-[#F5F5F7]/60 hover:text-[#FED66D] transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
                <span>contact@ideaalchemy.com</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-lg font-semibold text-[#F5F5F7] mb-4">
              Information
            </h3>
            <div className="space-y-3">
              <a
                href="/privacy"
                className="block text-[#F5F5F7]/60 hover:text-[#FED66D] transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="block text-[#F5F5F7]/60 hover:text-[#FED66D] transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#F5F5F7]/40 text-sm">
              © 2024 IdeaAlchemy. All rights reserved.
            </p>
            <p className="font-serif text-[#FED66D] text-sm italic">
              "Where ideas are transmuted into reality."
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;