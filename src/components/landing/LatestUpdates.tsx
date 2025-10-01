import React from 'react';

export default function LatestUpdates() {
  const updates = [
    {
      title: "Lorem ipsum placeholder news item",
      excerpt: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      date: "December 15, 2024",
      category: "Research"
    },
    {
      title: "Dolor sit amet placeholder news item",
      excerpt: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      date: "December 10, 2024",
      category: "Platform"
    },
    {
      title: "Veniam quis placeholder news item",
      excerpt: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
      date: "December 5, 2024",
      category: "Impact"
    }
  ];

  return (
    <section className="latest-updates py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Stay Updated
          </h2>
        </div>

        {/* Updates Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {updates.map((update, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
              {/* Category Badge */}
              <div className="mb-4">
                <span className="bg-[#FF3333] text-white px-3 py-1 rounded-full text-sm font-medium">
                  {update.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-black mb-4 leading-tight">
                {update.title}
              </h3>

              {/* Excerpt */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {update.excerpt}
              </p>

              {/* Date */}
              <div className="text-sm text-gray-500">
                {update.date}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="bg-[#FF3333] hover:bg-[#FF3333]/90 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200">
            Follow Our Progress
          </button>
        </div>
      </div>
    </section>
  );
}
