import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'AI', href: '#' },
    { name: 'Marketing', href: '#' },
    { name: 'Content Creation', href: '#' },
    { name: 'Make Money', href: '#' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-brand-light/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <span className="font-sans font-black text-2xl tracking-tighter text-brand-dark">
              DAHKA<span className="text-brand-orange">TECH</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-brand-orange font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Subscribe Button (Desktop) */}
          <div className="hidden md:flex items-center">
            <button className="bg-brand-orange hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-bold shadow-sm shadow-brand-orange/30 hover:shadow-brand-orange/50 hover:-translate-y-0.5 transition-all duration-200">
              Subscribe
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-brand-dark focus:outline-none p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 absolute w-full left-0 top-20 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-brand-orange hover:bg-brand-yellow/10 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 px-3">
              <button className="w-full bg-brand-orange hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold shadow-sm transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
