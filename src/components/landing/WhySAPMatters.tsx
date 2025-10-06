import React from 'react';

export default function WhySAPMatters() {
  const cards = [
    {
      title: "For Human Rights Defenders",
      features: [
        "Protection from surveillance",
        "Secure tools",
        "Legal guidance"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "For Citizens",
      features: [
        "Accessible platforms",
        "Civic education",
        "Data protection"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: "For Government",
      features: [
        "Authentic public feedback",
        "Inclusive consultation",
        "Evidence-based insights"
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    }
  ];

  return (
    <section id="democracy" className="why-sap-matters py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Why The Surveillance and Accountability Project Matters
          </h2>
        </div>

        {/* Three Column Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {cards.map((card, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 lg:p-10 hover:shadow-lg transition-shadow duration-300 text-center">
              {/* Icon */}
              <div className="w-16 h-16 bg-[#14256E] rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-white">
                  {card.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-black mb-6">
                {card.title}
              </h3>

              {/* Features */}
              <div className="space-y-3">
                {card.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center justify-center">
                    <div className="w-2 h-2 bg-[#14256E] rounded-full mr-3"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
