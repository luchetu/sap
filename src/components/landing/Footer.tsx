import React from 'react';

export default function Footer() {
  const quickLinks = ['Home', 'Research', 'Democracy', 'SDGs', 'About', 'Contact'];
  const socialLinks = [
    { name: 'Twitter', handle: '@SurveillanceAccountability', icon: '🐦' },
    { name: 'LinkedIn', handle: 'The Surveillance and Accountability Project', icon: '💼' },
    { name: 'Facebook', handle: 'The Surveillance and Accountability Project', icon: '📘' }
  ];

  return (
    <footer className="footer bg-[#14256E] text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo + Mission Statement */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">The Surveillance and Accountability Project</h3>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              African-led. Globally connected. Evidence-driven.
            </p>
            <p className="text-gray-400 text-sm">
              Protecting rights and empowering voices in Kenya's digital landscape.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-300 hover:text-[#FFE8B8] transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-300">
              <p>sapdigitalrights@proton.me</p>
              <p>Nairobi, Kenya</p>
            </div>
          </div>
        </div>

        {/* Social Links & Newsletter */}
        <div className="border-t border-white/20 pt-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className="flex items-center space-x-2 text-gray-300 hover:text-[#FFE8B8] transition-colors duration-200"
                  >
                    <span className="text-xl">{social.icon}</span>
                    <span className="text-sm">{social.handle}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Stay Informed</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#14256E]"
                />
                <button className="bg-[#14256E] hover:bg-[#14256E]/90 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Emergency Link */}
          <div className="mt-8 text-center">
            <a
              href="#"
              className="inline-flex items-center bg-[#14256E] hover:bg-[#14256E]/90 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              🚨 Report Threat Securely
            </a>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-white/20 text-center text-gray-300 text-sm">
            <p>&copy; 2024 The Surveillance and Accountability Project. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}


