import React from 'react';
import Image from 'next/image';

export default function UnderConstruction() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo */}
        <div className="mb-8">
          <Image
            src="/SAPnew.png"
            alt="The Surveillance and Accountability Project"
            width={300}
            height={100}
            className="mx-auto h-16 w-auto"
          />
        </div>

        {/* Main Content */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
          <div className="text-6xl mb-6">🚧</div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-[#14256E] mb-4">
            Under Construction
          </h1>
          
          <p className="text-xl text-[#14256E]/80 mb-8 leading-relaxed">
            We're working hard to bring you something amazing. This section of our website is currently under development.
          </p>
          
          <div className="bg-[#FFE8B8] rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-[#14256E] mb-3">
              The Surveillance and Accountability Project
            </h2>
            <p className="text-[#14256E]/80 mb-4">
              Stay tuned for updates on our surveillance research and digital democracy initiatives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://sapdigital.org" 
                className="bg-[#14256E] hover:bg-[#14256E]/90 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Visit Main Site
              </a>
              <a 
                href="mailto:sapdigitalrights@proton.me" 
                className="bg-[#FFE8B8] hover:bg-[#FFE8B8]/90 text-[#14256E] px-6 py-3 rounded-lg font-semibold transition-colors duration-200 border border-[#14256E]"
              >
                Contact Us
              </a>
            </div>
          </div>
          
          <div className="text-sm text-[#14256E]/60">
            <p>Protecting rights. Empowering voices. Building accountable democracy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
