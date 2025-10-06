import React from 'react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "The Surveillance and Accountability Project's digital security training saved my organization from a major surveillance attack. Their expertise in protecting human rights defenders is unmatched.",
      author: "Anonymous",
      role: "Human Rights Defender",
      organization: "Human Rights Defender"
    },
    {
      quote: "The civic engagement platform helped us reach marginalized communities in rural areas. For the first time, their voices were heard in governance.",
      author: "Anonymous",
      role: "Human Rights Defender",
      organization: "Human Rights Defender"
    },
    {
      quote: "The Surveillance and Accountability Project's research on government surveillance practices provided crucial evidence for our legal case. Their work is vital for accountability.",
      author: "Anonymous",
      role: "Human Rights Defender",
      organization: "Human Rights Defender"
    }
  ];

  return (
    <section id="about" className="testimonials py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            What People Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from human rights defenders, activists, and community leaders who have worked with The Surveillance and Accountability Project.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* Quote */}
              <div className="mb-6">
                <svg className="w-8 h-8 text-[#14256E] mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                </svg>
                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Author */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-[#14256E] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-black">{testimonial.author}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-sm text-[#14256E] font-medium">{testimonial.organization}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Ready to join our network of digital rights defenders?
          </p>
          <button className="bg-[#14256E] hover:bg-[#14256E]/90 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200">
            Get Involved
          </button>
        </div>
      </div>
    </section>
  );
}


