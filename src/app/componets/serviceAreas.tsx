"use client";

import React from 'react';

const states = [
  { name: "Gujarat", cities: "Ahmedabad, Surat, Vadodara" },
  { name: "Delhi", cities: "NCR region" },
  { name: "Maharashtra", cities: "Mumbai, Pune" },
  { name: "Madhya Pradesh", cities: "Indore, Bhopal" },
  { name: "Rajasthan", cities: "Jaipur, Udaipur" },
];

export default function ServiceAreas() {
  return (
    <section className="py-12 sm:py-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* HEADER */}
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 px-2">
            Where we operate (MNCs / multi-store)
          </h2>
          <p className="text-base sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
            Focused presence for enterprise contracts across India
          </p>
        </div>

        {/* MAP-STYLE GRID */}
        {/* Mobile: 1 col, Small Tablet: 2 cols, Desktop: 5 cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-10 sm:mb-12">
          {states.map((state, index) => (
            <div 
              key={index}
              className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/10 hover:border-green-500/50 transition-all duration-300 group active:scale-95 sm:active:scale-100"
            >
              <div className="flex items-start space-x-3">
                <div className="bg-green-500/10 p-1.5 rounded-lg flex-shrink-0 group-hover:bg-green-500/20 transition-colors">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0"> {/* min-w-0 prevents text overflow */}
                  <h3 className="font-bold text-white text-base sm:text-lg group-hover:text-green-400 transition-colors truncate">
                    {state.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-0.5 break-words leading-tight">
                    {state.cities}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* STATS ROW */}
        {/* Mobile: Horizontal grid (3 cols), Desktop: Horizontal grid (3 cols) */}
        <div className="grid grid-cols-2 gap-2 sm:gap-8 pt-8 sm:pt-12 border-t border-white/10">
          <div className="text-center px-1">
            <div className="text-2xl sm:text-4xl font-bold text-green-500 mb-1 sm:mb-2">10+</div>
            <div className="text-[10px] sm:text-base text-gray-400 uppercase tracking-wide">States Covered</div>
          </div>
          <div className="text-center px-1 border-l border-white/10 sm:border-none">
            <div className="text-2xl sm:text-4xl font-bold text-green-500 mb-1 sm:mb-2">50+</div>
            <div className="text-[10px] sm:text-base text-gray-400 uppercase tracking-wide">Cities Served</div>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-8 sm:mt-12 text-center">
          <p className="text-sm sm:text-base text-gray-400 mb-4 px-4">
            Don&apos;t see your city? We&apos;re expanding — get in touch!
          </p>
          <a
            href="/contact"
            className="inline-block bg-green-600 text-white text-sm sm:text-base px-6 sm:px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-all shadow-lg shadow-green-900/20 active:scale-95"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}