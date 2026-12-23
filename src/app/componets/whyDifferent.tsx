"use client";

import React from 'react';
import { business } from '@/lib/business';

const differences = [
  {
    title: "No Hidden Costs",
    description: "What we quote is what you pay. No surprise charges or fine print.",
    gradient: "from-green-500 to-emerald-600",
    icon: (
      <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: "Same Day Service",
    description: "Equipment breaks down? We come to you the same day in most cases.",
    gradient: "from-blue-500 to-blue-600",
    icon: (
      <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    title: "Real People, Real Help",
    description: "Talk to actual technicians who know printers inside out, not call centers.",
    gradient: "from-purple-500 to-purple-600",
    icon: (
      <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  }
];

export default function WhyDifferent() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why We&apos;re Different
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We don&apos;t do corporate jargon. Here&apos;s what actually makes us different.
          </p>
        </div>

        {/* Bento Box Style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differences.map((item, index) => (
            <div 
              key={index}
              className={`group relative bg-gradient-to-br ${item.gradient} rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 p-8`}
            >
              {/* Icon */}
              <div className="flex justify-center mb-6 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                {item.icon}
              </div>

              {/* Content */}
              <div className="text-white text-center">
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-white/90">{item.description}</p>
              </div>

              {/* Decorative circle */}
              <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-white/10 rounded-full"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            Want to see the difference for yourself?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Get a Quote
            </a>
            <a
              href={business.phoneHref}
              className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:border-gray-400 transition-colors"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
