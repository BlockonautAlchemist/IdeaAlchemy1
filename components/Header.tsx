'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0B0B12]/95 backdrop-blur-md border-b border-[#FED66D]/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="flex items-center space-x-2 group" data-analytics="header-logo">
              <div className="w-8 h-8 bg-gradient-to-r from-[#FED66D] to-[#F59E0B] rounded-full flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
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
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[#F5F5F7] hover:text-[#FED66D] transition-colors duration-300 text-sm font-medium"
                data-analytics={`header-nav-${item.label.toLowerCase().replace(' ', '-')}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#start-prototype"
              className="btn-primary text-sm"
              data-analytics="header-cta-start-prototype"
            >
              Start Your Prototype
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#F5F5F7] hover:text-[#FED66D] transition-colors duration-300"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#0B0B12]/95 backdrop-blur-md border-t border-[#FED66D]/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 text-[#F5F5F7] hover:text-[#FED66D] transition-colors duration-300 text-sm font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-analytics={`mobile-nav-${item.label.toLowerCase().replace(' ', '-')}`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2">
                <a
                  href="#start-prototype"
                  className="block w-full text-center btn-primary text-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-analytics="mobile-cta-start-prototype"
                >
                  Start Your Prototype
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;