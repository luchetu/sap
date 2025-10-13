import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="hero relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat" 
             style={{
               backgroundImage: "url('/hero.avif')"
             }}>
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50"></div>
      
      
      {/* Hero content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto pt-16">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
          Protecting Rights. Empowering Voices. Building Accountable Democracy.
        </h1>
        
        <p className="text-lg md:text-xl lg:text-2xl mb-12 text-gray-200 max-w-4xl mx-auto leading-relaxed">
          In Kenya's rapidly digitizing landscape, human rights defenders face unprecedented surveillance threats while citizens struggle to participate in governance. The Surveillance and Accountability Project bridges this gap with cutting-edge research and inclusive technology that makes democracy secure and accessible.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-[#14256E] hover:bg-[#14256E]/90 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 w-full sm:w-auto">
            Get Involved
          </button>
          
          <button className="bg-[#FFE8B8] hover:bg-[#FFE8B8]/90 text-[#14256E] px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 w-full sm:w-auto">
            Our Research
          </button>
          
          <button className="border-2 border-white text-white hover:bg-white hover:text-[#14256E] px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 w-full sm:w-auto">
            Platform Demo
          </button>
        </div>
      </div>
    </section>
  );
}