import React from 'react';

export default function Products() {
  return (
    <section id="research" className="products py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Our Two Pillars, One Mission
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine cutting-edge surveillance research with inclusive digital democracy platforms — protecting defenders and empowering citizens.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Product 1: Surveillance Research */}
          <div className="bg-gray-50 rounded-2xl p-8 lg:p-10 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#14256E] rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-black">Surveillance Research & HRD Protection</h3>
            </div>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              We investigate and expose digital surveillance threats targeting Kenya's human rights community, while equipping defenders with tools to stay safe.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-[#14256E] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700">Forensic analysis of spyware and malware</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-[#14256E] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700">Investigations into government surveillance practices</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-[#14256E] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700">Digital security workshops for journalists and activists</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-[#14256E] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700">Annual <em>State of Surveillance in Kenya</em> reports</span>
              </div>
            </div>

            <button className="w-full bg-[#14256E] hover:bg-[#14256E]/90 text-white font-bold py-4 px-6 rounded-xl transition-colors duration-200">
              Explore Our Research
            </button>
          </div>

          {/* Product 2: Digital Democracy */}
          <div className="bg-gray-50 rounded-2xl p-8 lg:p-10 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-[#FFE8B8] rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-[#14256E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-black">Digital Democracy & Public Participation</h3>
            </div>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              We build surveillance-safe civic engagement platforms that empower all Kenyans to meaningfully participate in democratic processes.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-[#14256E] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700">Multi-language support (Kiswahili, English, local languages)</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-[#14256E] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700">USSD & SMS integration for feature phone users</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-[#14256E] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700">Real-time analytics for government decision-making</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-[#14256E] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-gray-700">Civic education programs for marginalized communities</span>
              </div>
            </div>

            <button className="w-full bg-[#FFE8B8] hover:bg-[#FFE8B8]/90 text-[#14256E] font-bold py-4 px-6 rounded-xl transition-colors duration-200">
              Platform Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


