import React from 'react';
import Image from 'next/image';

export default function Navigation() {
  const navItems = ['Home', 'Research', 'Democracy', 'SDGs', 'About', 'Contact'];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#FFE8B8]/95 backdrop-blur-md border-b border-[#FFE8B8]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/SAPnew.png"
              alt="The Surveillance and Accountability Project"
              width={240}
              height={80}
              className="h-16 w-auto"
            />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#14256E] hover:text-[#14256E]/80 transition-colors duration-200 font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex-shrink-0">
            <button className="bg-[#14256E] hover:bg-[#14256E]/90 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200">
              Get Involved
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-[#14256E] hover:text-[#14256E]/80 transition-colors duration-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}


